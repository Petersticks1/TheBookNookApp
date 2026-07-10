import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

/**
 * Typed wrapper for useDispatch.
 * Use this throughout the app instead of plain `useDispatch` for strict typing.
 */
export const useAppDispatch: () => AppDispatch = useDispatch;

/**
 * Typed wrapper for useSelector.
 * Use this throughout the app instead of plain `useSelector` for strict typing.
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
