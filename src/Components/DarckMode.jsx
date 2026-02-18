import { IconButton, useTheme } from "@mui/material";
import { SunDim, Moon } from "lucide-react";
import { useContext } from "react";
import { ColorModeContext } from "../context/ColorModeContext";

export default function ToggleColorMode() {
  const colorMode = useContext(ColorModeContext);
  const theme = useTheme();

  return (
    <IconButton
      onClick={colorMode.toggleColorMode}
      sx={{
        width: 35,
        height: 35,
        borderRadius: '50%',
        backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#000',
        color: '#ffffff',
        '&:hover': {
          backgroundColor: theme.palette.mode === 'dark' ? '#555' : '#333',
        }
      }}
    >
      {theme.palette.mode === 'dark' ? <SunDim size={20} /> : <Moon size={20} />}
    </IconButton>
  );
}