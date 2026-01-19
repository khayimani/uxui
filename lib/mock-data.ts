import { CompilerOutput } from "@/types";

export const MOCK_OUTPUT: CompilerOutput = {
    designIntent: "This interface prioritizes calm authority and clarity.\nVisual noise is minimized.\nHierarchy is explicit.\nInteraction is restrained.\nThe system favors structure over expression.",
    tokens: {
        colors: {
            background: "#FFFFFF",
            surface: "#F8F8F8",
            primary: "#0F172A",
            secondary: "#475569",
            accent: "#2563EB",
            border: "#E2E8F0"
        },
        typography: {
            fontFamily: "Inter",
            baseFontSize: "16px",
            scale: [12, 14, 16, 20, 24, 32]
        },
        spacing: {
            xs: "4px",
            sm: "8px",
            md: "16px",
            lg: "24px",
            xl: "32px"
        },
        radius: {
            sm: "6px",
            md: "10px",
            lg: "16px"
        },
        shadow: {
            sm: "none",
            md: "0 6px 16px rgba(0,0,0,0.06)"
        }
    },
    designRules: [
        "One primary action per screen",
        "Accent color used only for primary actions",
        "No gradients",
        "No more than two font weights per screen",
        "Borders preferred over shadows"
    ],
    tailwindConfig: `import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        surface: "#F8F8F8",
        primary: "#0F172A",
        secondary: "#475569",
        accent: "#2563EB",
        border: "#E2E8F0",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      boxShadow: {
        sm: "none",
        md: "0 6px 16px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;`,
    components: {
        Button: `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }`,
        Input: `import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }`,
        Card: `import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }`,
        Navbar: `import * as React from "react"
import { cn } from "@/lib/utils"

export function Navbar({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      className={cn("flex items-center space-x-4 lg:space-x-6 border-b px-6 h-16", className)}
      {...props}
    >
      <a href="#" className="text-sm font-medium transition-colors hover:text-primary">
        Overview
      </a>
      <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        Customers
      </a>
      <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        Products
      </a>
      <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
        Settings
      </a>
    </nav>
  )
}`,
        Section: `import * as React from "react"
import { cn } from "@/lib/utils"

export function Section({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("py-12 md:py-16 lg:py-24", className)}
      {...props}
    />
  )
}`
    },
    samplePage: `import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/ui/navbar"
import { Section } from "@/components/ui/section"

export default function SamplePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main>
        <Section className="text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Build Faster. Ship Smarter.
          </h1>
          <p className="text-xl text-muted-foreground max-w-[600px] mx-auto">
            The complete platform for building modern web applications. 
            Focus on your code, not your infrastructure.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">Documentation</Button>
          </div>
        </Section>

        <Section className="bg-surface">
          <div className="container mx-auto px-4 grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Analytics</CardTitle>
                <CardDescription>Real-time insights for your app.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Track visitors, events, and performance metrics with zero configuration.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Database</CardTitle>
                <CardDescription>Serverless storage for everyone.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Scalable, reliable, and fast. Built on top of the world's best open source databases.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Authentication</CardTitle>
                <CardDescription>Secure login for your users.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Add sign up, sign in, and user management to your app in minutes.</p>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section>
          <div className="container mx-auto px-4 max-w-md space-y-6 text-center">
            <h2 className="text-3xl font-bold">Stay Updated</h2>
            <p className="text-muted-foreground">
              Join our newsletter to get the latest updates and news.
            </p>
            <div className="flex gap-2">
              <Input placeholder="Enter your email" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </Section>
      </main>
    </div>
  )
}`,
    usageConstraints: [
        "Do not introduce new colors",
        "Do not override spacing utilities",
        "Extend only via tokens",
        "All layouts must use Section"
    ]
};
