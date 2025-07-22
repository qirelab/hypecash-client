'use client';
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { handleCashoutsFetch } from '@/api/cashout';
import { setCashouts } from '@/store/slice/cashout';

export default function Cashouts() {
  const hasRun = useRef(false);
  const cashouts = useSelector((state: RootState) => state.cashouts.cashouts);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleCashouts = async () => {
      if (hasRun.current || cashouts.length > 0) return;
      hasRun.current = true;
      const res = await handleCashoutsFetch(20);
      try {
        if (res.data)
          dispatch(setCashouts(res.data));
      } catch (err) {
        console.error(err);
      }
    };

    handleCashouts();
  }, []);

  return null;
}
