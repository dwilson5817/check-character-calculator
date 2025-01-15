import { convertToWord } from './phonetics.ts';
import { checkForSpecialLocation } from './specialLocations.ts';

export const getCheckChar = (location: string): string | undefined => {
    if (location.length !== 4) return;

    let i = 0;

    for (let j = 2; j < 6; j++)
        i += location.charCodeAt(j % 4) * (j % 3 * 2 + 3);

    return convertToWord(String.fromCharCode((i % 26) + 65));
}

export const getCheckCharOrSpecial = (location: string) =>
    checkForSpecialLocation(location)?.check(location) || getCheckChar(location)
