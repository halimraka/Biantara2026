export function isActive(currentPath: string, path: string): boolean {
    return currentPath === path;
}

export interface NavigationProps {
    currentPath: string;
}