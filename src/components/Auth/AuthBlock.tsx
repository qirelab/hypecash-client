"use client";

import React, { useState } from "react";
import { Button, TextField, Box, Typography, IconButton } from "@mui/material";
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
    const [errorEmail, setErrorEmail] = useState('');
    const [errorPassword, setErrorPassword] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const authStore = useAuthStore();

    const validateEmail = (value: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    };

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
            setErrorPassword('');
            setErrorEmail('');
            if (!validateEmail(email)) {
                setErrorEmail("Invalid email address");
                return;
            }
            if (password.length < 6) {
                setErrorPassword("Password must be at least 6 characters long");
                return;
            }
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
                            <Box className={styles.inputAdornment}>
                                {!!errorEmail || !!error ? (<img src="/images/email-icon-error.png" alt="Icon" />)
                                    : (<img src="/images/email-icon.png" alt="Icon" />)}
                                <span className={styles.inputDivider}></span>
                            </Box>
                        ),
                    }}
                    className={styles.textField}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    error={!!errorEmail || !!error}
                />

                {emailFocused && (
                    <TextField
                        variant="outlined"
                        fullWidth
                        id="password"
                        type={showPassword ? "text" : "password"}
                        InputProps={{
                            startAdornment: (
                                <Box className={styles.inputAdornment}>
                                    {!!errorPassword || !!error ? (<img src="/images/password-icon-error.png" alt="Icon" />)
                                        : (<img src="/images/password-icon.png" alt="Icon" />)}
                                    <span className={styles.inputDivider}></span>
                                </Box>
                            ),
                            endAdornment: (
                                <IconButton
                                    className={styles.endAdornment}
                                    onClick={handleClickShowPassword}
                                >
                                    {showPassword ? <img src="/images/eye-off.png" alt="Icon" /> : <img src="/images/eye-on.png" alt="Icon" />}
                                </IconButton>
                            ),
                        }}
                        className={styles.textField}
                        error={!!errorPassword || !!error}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                )}
                {(error || errorEmail || errorPassword) && (
                    <Typography color="error" align="center">
                        {error || errorEmail || errorPassword}
                    </Typography>
                )}
                <Button
                    fullWidth
                    variant="contained"
                    color="success"
                    className={styles.startButton}
                    startIcon={<img src="/images/rocket-icon.png" alt="Start" />}
                    onClick={() => {
                        handleSignUp();
                    }}>
                    START EARNING NOW
                </Button>
            </form>

            <Box className={styles.divider}>
                <img src="/images/left-line-icon.png"></img>
                <Typography variant="body2" className={styles.text}>
                    OR
                </Typography>
                <img src="/images/rigth-line-icon.png"></img>
            </Box>

            <Box className={styles.authbuttons}>
                <Button
                    fullWidth
                    variant="contained"
                    className={styles.googlebutton}
                    onClick={() => {
                        void handleSignInWithGoogle();
                    }}
                >
                    <img src="/images/google-icon.png" alt="Google" />
                    Sign Up with Google
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    className={styles.facebookbutton}
                >
                    <img src="/images/facebook-icon.png" alt="Facebook" />
                    Sign Up with Facebook
                </Button>
            </Box>
        </Box>
    );
};

export default AuthBlock;


