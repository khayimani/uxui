export type ProjectType = "landing page" | "simple SaaS UI";

export interface UserInput {
    projectType: ProjectType;
    targetVibe: string;
    keyAdjectives: string;
    referenceProducts: string;
    targetUserState: string;
    avoid: string;
}

export interface DesignTokens {
    colors: {
        background: string;
        surface: string;
        primary: string;
        secondary: string;
        accent: string;
        border: string;
    };
    typography: {
        fontFamily: string;
        baseFontSize: string;
        scale: number[];
    };
    spacing: Record<string, string>;
    radius: Record<string, string>;
    shadow: Record<string, string>;
}

export interface CompilerOutput {
    designIntent: string;
    tokens: DesignTokens;
    designRules: string[];
    tailwindConfig: string;
    components: {
        Button: string;
        Input: string;
        Card: string;
        Navbar: string;
        Section: string;
    };
    samplePage: string;
    usageConstraints: string[];
}
