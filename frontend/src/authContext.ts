import { createContext } from "react";
import type { TwitchAuth } from "../auth/types";

export const AuthContext = createContext<TwitchAuth | null>(null);
