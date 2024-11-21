"use client";

import React, { useState } from "react";
import { Button, TextField, Box, Typography, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import styles from './authblock.module.scss'
import { useAuthStore } from "@/hooks/use-auth-store";
import { api } from "@/configs/api";
import { signInWithGoogle } from "@/configs/firebase-config";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";

const AuthBlock: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const theme = useTheme();
    const authStore = useAuthStore();
    const loginMutation = api.login.useMutation({
        onSuccess(data) {
            authStore.set({
                status: "authenticated",
                user: data.body,
            });
        },
    });

    async function handleSignInWithGoogle(): Promise<void> {
        try {
            setError('');
            const userCredentials = await signInWithGoogle();
            const accessToken = await userCredentials.user.getIdToken();
            await loginMutation.mutateAsync({
                headers: {
                    authorization: `Bearer ${accessToken}`,
                },
                body: null,
            });
        } catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("An unknown error occurred");
            }
        }
    }

    async function handleSignUp(): Promise<void> {
        try {
            setError('');
            const auth = getAuth();
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
            const accessToken = await userCredentials.user.getIdToken();
            await loginMutation.mutateAsync({
                headers: {
                    authorization: `Bearer ${accessToken}`,
                },
                body: null,
            });
        } catch (error: unknown) {
            if (error instanceof FirebaseError && error.code === "auth/email-already-in-use") {
                console.log("Email already in use. Trying to log in...");
                await handleSignIn(); 
            } else if (error instanceof Error) {
                setError(error.message);
                console.log(error.message);
            } else {
                setError("An unknown error occurred");
                console.log("An unknown error occurred");
            }
        }
    }

    async function handleSignIn(): Promise<void> {
        try {
            setError('');
            const auth = getAuth();
            const userCredentials = await signInWithEmailAndPassword(auth, email, password)
            const accessToken = await userCredentials.user.getIdToken();
            await loginMutation.mutateAsync({
                headers: {
                    authorization: `Bearer ${accessToken}`,
                },
                body: null,
            });
        } catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("An unknown error occurred");
            }
        }
    }

    const handleClickShowPassword = () => setShowPassword((prev) => !prev);
    return (
        <Box
            className={styles.container}>
            <Box className={styles.textContainer}>
                <Typography variant="h5" className={styles.title}>
                    <span style={{ color: '#91FF4D' }}>SIGN UP </span>
                    <span>FOR FREE</span>
                </Typography>
                <Typography variant="body1" className={styles.subTitle}>
                    AND WIN UP TO $250 IN THE FREE CASE
                </Typography>
            </Box>

            <Box className={styles.backgroundImage} />

            <form className={styles.form}>
                <TextField
                    variant="outlined"
                    fullWidth
                    id="email"
                    onFocus={() => setEmailFocused(true)}
                    InputProps={{
                        startAdornment: (
                            <Box sx={{ position: 'absolute', top: 0, bottom: 0, left: '12px', display: 'flex', alignItems: 'center' }}>
                                <img src="/images/email-icon.png" alt="Icon" />
                                <span style={{ width: '1px', height: '12px', marginLeft: '12px', marginRight: '12px', backgroundColor: theme.palette.primary.main, opacity: '20%' }}></span>
                            </Box>
                        ),
                    }}
                    sx={{
                        backgroundColor: "#3E4479",
                        borderRadius: '8px',
                        '& .MuiOutlinedInput-root': {
                            paddingLeft: '3.5rem',
                            borderRadius: '8px',
                        },
                        input: {
                            color: "#A7B1F4",
                        },
                    }}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                />

                {emailFocused && (
                    <TextField
                        variant="outlined"
                        fullWidth
                        id="password"
                        type={showPassword ? "text" : "password"}
                        InputProps={{
                            startAdornment: (
                                <Box sx={{ position: 'absolute', top: 0, bottom: 0, left: '12px', display: 'flex', alignItems: 'center' }}>
                                    <img src="/images/email-icon.png" alt="Icon" />
                                    <span style={{ width: '1px', height: '12px', marginLeft: '12px', marginRight: '12px', backgroundColor: theme.palette.primary.main, opacity: '20%' }}></span>
                                </Box>
                            ),
                            endAdornment: (
                                <IconButton
                                    sx={{ position: "absolute", right: 2 }}
                                    onClick={handleClickShowPassword}
                                >
                                    {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                                </IconButton>
                            ),
                        }}
                        sx={{
                            backgroundColor: "#3E4479",
                            borderRadius: '8px',
                            '& .MuiOutlinedInput-root': {
                                paddingLeft: '3.5rem',
                                borderRadius: '8px',
                            },
                            input: {
                                color: "#A7B1F4",
                            },
                        }}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                )}
                {error && <Typography color="error" align="center">{error}</Typography>}
                <Button
                    fullWidth
                    variant="contained"
                    color="success"
                    sx={{
                        height: 48,
                        borderRadius: '8px',
                        fontWeight: 900,
                        textTransform: "none",
                    }}
                    onClick={() => {
                        handleSignUp();
                    }}
                >
                    <img src="/images/rocket-icon.png" alt="Start" style={{ width: 20, height: 20, marginRight: 8 }} />
                    START EARNING NOW
                </Button>
            </form>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: '20px', marginTop: '20px' }}>
                <img src="/images/left-line-icon.png" style={{ width: '13rem', height: '0.25rem', objectFit: 'contain' }}></img>
                <Typography variant="body2" sx={{ paddingX: '1rem', fontWeight: 500, color: theme.palette.text.secondary }}>
                    OR
                </Typography>
                <img src="/images/rigth-line-icon.png" style={{ width: '13rem', height: '0.25rem', objectFit: 'contain' }}></img>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: '20px' }}>
                <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                        height: 48,
                        backgroundColor: "#ffffff",
                        color: "#000000",
                        fontWeight: 900,
                        textTransform: "none",
                        borderRadius: '8px'
                    }}
                    onClick={() => {
                        void handleSignInWithGoogle();
                    }}
                >
                    <img src="/images/google-icon.png" alt="Google" style={{ width: 20, height: 20, marginRight: 8 }} />
                    Sign Up with Google
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    sx={{
                        height: 48,
                        backgroundColor: "#1877F2",
                        color: "#ffffff",
                        fontWeight: 900,
                        textTransform: "none",
                        borderRadius: '8px'
                    }}
                >
                    <img src="/images/facebook-icon.png" alt="Facebook" style={{ width: 20, height: 20, marginRight: 8 }} />
                    Sign Up with Facebook
                </Button>
            </Box>
        </Box>
    );
};

export default AuthBlock;


