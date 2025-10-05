import { ThemeProvider as NextThemeProvider, ThemeProviderProps } from "next-themes"

export default function ThemeProviderWrapper({ children, ...props }: ThemeProviderProps) {
    return (
        <NextThemeProvider {...props}>
            {children}
        </NextThemeProvider>
    )
}
