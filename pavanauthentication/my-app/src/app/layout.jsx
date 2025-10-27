import Navbar from "./components/Navbar";
import "./globals.css";
import Footer from "./components/Footer.";
import { ThemeProvider } from "./context/ThemeContext";

export default function RootLayout({children}) {
  
  return (
    <>
      <html lang="en" >
     
      
        <body>
            <ThemeProvider>
          <Navbar />
  
        {children}
            
            </ThemeProvider>
            <Footer />
        </body>
      
      </html>
    </>
  )
}



