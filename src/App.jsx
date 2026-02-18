import { Outlet } from "react-router";
import Header from "./Components/Header";
import { Toaster } from "react-hot-toast";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { useState, useMemo } from 'react';
import ToggleColorMode from "./Components/DarckMode";
import {ColorModeContext} from "./context/ColorModeContext";
  const customColors = {
    light: {
      background: {
        default: '#ffffff',
        paper: '#f8f9fa',
      },
      text: {
        primary: '#1a1a1a',
        secondary: '#666666',
      },
      primary: {
        main: '#1976d2',
      },
    },
    dark: {
      background: {
        default: '#0f0f0f',
        paper: '#1a1a1a',
      },
      text: {
        primary: '#ffffff',
        secondary: '#b0b0b0',
      },
      primary: {
        main: '#90caf9',
      },
    }
  };

export default function App() {
  const [mode, setMode] = useState('light');

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );



  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          background: customColors[mode].background,
          text: customColors[mode].text,
          primary: customColors[mode].primary,
        },
      }),
    [mode],
  );
  const mobileStyle = {
    backgroundColor: theme.palette.mode === 'dark' ? '#ffffff' : '#181818',
    color: theme.palette.text.primary,
  };

    const mobileHeaderStyle = {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.primary,
    border: theme.palette.mode === 'dark' ? '1px solid #a5a5a5c0' : '1px solid #e0e0e0'
  };
  
  const BackgroundColor = theme.palette.mode === 'dark' && "#3e3e3e" ;
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Toaster 
          position="top-left" 
          toastOptions={{
            style: {
              background: BackgroundColor,
              color: customColors[mode].text.secondary,
            },
          }}
        /> 
        
        <div className="w-full flex justify-center relative">
         
          <div className="hidden lg:block fixed top-6 right-6 z-50">
            <ToggleColorMode />
          </div>

          <div className="lg:hidden fixed top-4 right-4 z-50">
            <ToggleColorMode />
          </div>

          <div className="hidden lg:flex w-full justify-center pt-[40px]">
            <div className="flex w-fit">
              <Header/>
              <Outlet/>
            </div>
          </div>

             <div className="lg:hidden w-fit h-fit ">


         <div style={mobileStyle} className="   w-[350px] flex !flex-col   h-fit  ">
         <div  className="w-full    h-[110px]  rounded-[0px_0px_0px_40px]">

                </div>


           <div  style={mobileHeaderStyle}  className="   w-[350px] flex !flex-col bg-[#ffffff] !border-[0px_1px_1px_1px]  justify-center  h-fit   ">
        
          <Outlet/>
          <Header/>
      </div>


      </div>


     </div>
      
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}