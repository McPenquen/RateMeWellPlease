import './style.css'

export function getCSSVar(name: string, fallback = '#ffffff'): string
{
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
}

export function getRandomNumberInRange(min: number, max: number): number
{
    if (min > max)
    {
        [min, max] = [max, min];
    }
    return Math.random() * (max - min) + min;
}