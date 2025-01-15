import { letters, numbers } from './constants.ts';
import { checkForSpecialLocation } from './specialLocations.ts';

export const convertToWord = (character: string): string =>
    isNaN(Number(character)) ? letters[character.toUpperCase().charCodeAt(0) - 65] : numbers[Number(character)]

export const getPhonetic = (location: string, start: number = 0, end: number = location.length): string[] =>
    location.substring(start, end).split('').map(letter => convertToWord(letter))

export const getPhoneticOrSpecial = (location: string) =>
    checkForSpecialLocation(location)?.phonetic(location) || getPhonetic(location)
