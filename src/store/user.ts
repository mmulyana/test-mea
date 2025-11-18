import { atomWithStorage } from "jotai/utils"

export const userAtom = atomWithStorage<null | any>("user", null)
