import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "LangQuiz",
    description: "Vocabulary learning made easy",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="min-h-screen bg-gray-50">
                    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
                        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                            <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                                <div className="bg-blue-600 p-1.5 rounded-lg">
                                    <BookOpen className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                    LangQuiz
                                </span>
                            </Link>
                            <nav className="flex items-center space-x-6">
                                <Link href="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                                    Library
                                </Link>
                                <Link href="/history" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                                    History
                                </Link>
                            </nav>
                        </div>
                    </header>
                    <main>{children}</main>
                </div>
            </body>
        </html>
    );
}
