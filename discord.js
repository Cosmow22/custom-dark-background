(async () => {
    const { backgroundColor } =
        await browser.storage.local.get("backgroundColor");

    if (!backgroundColor) return;

    const darkColor = `color-mix(in srgb, ${backgroundColor} 70%, black)`;
    const lightColor = `color-mix(in srgb, ${backgroundColor} 95%, white)`; 

    const style = document.createElement("style");

    style.id = "custom-discord-background";

    style.textContent = `
        html.theme-dark {
            --background-base-lowest: ${backgroundColor} !important;
            --background-base-lower: ${backgroundColor} !important;
            --background-base-low: ${backgroundColor} !important;

            --background-primary: ${backgroundColor} !important;
            --background-secondary: ${backgroundColor} !important;
            --background-secondary-alt: ${backgroundColor} !important;
            --background-tertiary: ${backgroundColor} !important;

            --bg-base-primary: ${backgroundColor} !important;
            --bg-base-secondary: ${backgroundColor} !important;
            --bg-base-tertiary: ${backgroundColor} !important;

            --background-floating: ${backgroundColor} !important;
            --background-nested-floating: ${backgroundColor} !important;
            --bg-surface-overlay: ${backgroundColor} !important;
            --bg-surface-raised: ${backgroundColor} !important;

            --modal-background: ${backgroundColor} !important;
            --modal-footer-background: ${backgroundColor} !important;

            --channeltextarea-background: ${backgroundColor} !important;

        }

        .sidebar_pog62O {
            --background-base-lowest: ${darkColor} !important;
            --background-base-lower: ${darkColor} !important;
            --background-base-low: ${darkColor} !important;
            --background-primary: ${darkColor} !important;
            --background-secondary: ${darkColor} !important;
            --background-tertiary: ${darkColor} !important;
        }

        .panels_pog62O {
            background: ${lightColor} !important;
        }

        .scrollableContainer_2x8-Qn {
            background: ${lightColor} !important;
        }
        
        .tree_5dqHTG, .title_3zSH5d {
            background: ${darkColor} !important;
        }

        .title_z_gUBg {
            background: ${backgroundColor} !important;
        }

        .container_g2fiji {
            background: ${lightColor} !important;
        }
    `;
    document.head.appendChild(style);
})();