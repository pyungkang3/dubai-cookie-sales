import '@mantine/core/styles.css';
import './globals.css';
import { ColorSchemeScript, MantineProvider, createTheme } from '@mantine/core';

export const metadata = {
  title: 'Dubai Cookie Sales - 압도적인 쫀득함',
  description: '럭셔리한 두바이 피스타치오 쿠나파 쿠키',
};

const theme = createTheme({
  primaryColor: 'green',
  fontFamily: 'SF Pro Display, Inter, sans-serif',
  headings: {
    fontFamily: 'SF Pro Display, Inter, sans-serif',
  },
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
