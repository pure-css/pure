import { useColorMode } from '@docusaurus/theme-common';
import ColorModeToggle from '@theme/ColorModeToggle';

// Cycles between the system setting, light and dark.
function ThemeToggle() {
    const { colorModeChoice, setColorMode } = useColorMode();
    return (
        // Keep the click from reaching ui.js, which would close the mobile menu.
        <div className="theme-toggle" onClick={(e) => e.stopPropagation()}>
            <ColorModeToggle
                respectPrefersColorScheme
                value={colorModeChoice}
                onChange={setColorMode}
            />
        </div>
    );
}

export default ThemeToggle;
