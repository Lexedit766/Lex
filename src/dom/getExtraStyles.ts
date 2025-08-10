import { parseAllowedColor, parseAllowedFontSize } from '@/styleConfig';

export const getExtraStyles = (element: HTMLElement): string => {
    let extra = '';
    const fontSize = parseAllowedFontSize(element.style.fontSize);
    const backgroundColor = parseAllowedColor(element.style.backgroundColor);
    const color = parseAllowedColor(element.style.color);

    if (fontSize && fontSize !== '15px') extra += `font-size: ${fontSize};`;
    if (backgroundColor && backgroundColor !== 'rgb(255, 255, 255)') {
        extra += `background-color: ${backgroundColor};`;
    }
    if (color && color !== 'rgb(0, 0, 0)') extra += `color: ${color};`;

    return extra;
};
