import { createContext, useContext, useSyncExternalStore } from "react";
import { isMotionReduced, subscribeMotion } from "@/lib/motion";

export const StillContext = createContext(false);

// The site's own motion switch (the pause button in the header and the system setting, lib/motion.ts), so a paused
// page also holds the scenes on their poster.
const subscribe = subscribeMotion;
const getSnapshot = isMotionReduced;

function getServerSnapshot() {
	return false;
}

export function useReducedMotion() {
	const still = useContext(StillContext);
	const reduced = useSyncExternalStore(
		subscribe,
		getSnapshot,
		getServerSnapshot,
	);
	return still || reduced;
}
