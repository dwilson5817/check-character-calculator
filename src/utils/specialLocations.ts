import { getCheckChar } from './checkCharacter.ts';
import { getPhonetic, getPhoneticOrSpecial } from './phonetics.ts';

interface SpecialLocation {
    validator: (location: string) => boolean,
    check: (location: string) => string | undefined,
    phonetic: (location: string) => string[],
}

export const checkForSpecialLocation = (location: string): SpecialLocation | undefined =>
    specialLocations.filter((specialLocation) => specialLocation.validator(location))[0] || null

const specialLocations: SpecialLocation[] = [
    {
        validator: location => location.endsWith('-'),
        check: location => getCheckChar(location),
        phonetic: location => ["BEFORE", getPhoneticOrSpecial(location.substring(0, location.length - 1))].flat(),
    },
    {
        validator: location => location.endsWith('+'),
        check: location => getCheckChar(location),
        phonetic: location => ["AFTER", getPhoneticOrSpecial(location.substring(0, location.length - 1))].flat(),
    },
    {
        validator: location => location === "SOB",
        check: _ => "SIERRA",
        phonetic: _ => ["SOB"],
    },
    {
        validator: location => location === "DPA",
        check: _ => "VICTOR",
        phonetic: _ => ["DPA"],
    },
    {
        validator: location => location === "RETS",
        check: location => getCheckChar(location),
        phonetic: _ => ["RETURNS"],
    },
    {
        validator: location => location.startsWith('CA'),
        check: location => getCheckChar(location),
        phonetic: location => ["CASH OFFICE", getPhonetic(location, 2, 4)].flat(),
    },
    {
        validator: location => location.startsWith('J'),
        check: location => getCheckChar(location),
        phonetic: location => ["JEWELLERY", getPhonetic(location, 1, 4)].flat(),
    },
    {
        validator: location => location.startsWith('S'),
        check: location => getCheckChar(location),
        phonetic: location => ["SECURITY", getPhonetic(location, 1, 4)].flat(),
    },
    {
        validator: location => location.startsWith('L'),
        check: location => getCheckChar(location),
        phonetic: location => [getPhonetic(location, 1, 3), "LINBIN", getPhonetic(location, 3, 4)].flat(),
    },
    {
        validator: location => location.startsWith('Z'),
        check: location => getCheckChar(location),
        phonetic: location => [getPhonetic(location, 1, 3), "BULK", getPhonetic(location, 3, 4)].flat(),
    }
]
