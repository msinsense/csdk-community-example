import type { ThemeSettings } from "@sisense/sdk-ui"

// WCAG AA-safe series colors (>= 4.5:1 contrast against a white background),
// chosen to also stay distinguishable from each other for color-blind users.
//
// Note: DashboardById only forwards this theme's `dashboard` and `palette` keys to
// the embedded dashboard's own filters/widgets — everything else below applies to
// components rendered directly by this app (e.g. the ReportTab ColumnChart), not to
// the Custom Widget tab's embedded dashboard.
export const highContrastTheme: ThemeSettings = {
  palette: {
    variantColors: ["#000000", "#0B3D91", "#7A0000", "#145A32", "#4A148C", "#7A4B00"],
  },
  chart: {
    textColor: "#000000",
    secondaryTextColor: "#000000",
    backgroundColor: "#FFFFFF",
  },
  typography: {
    primaryTextColor: "#000000",
    secondaryTextColor: "#000000",
    hyperlinkColor: "#000000",
    hyperlinkHoverColor: "#000000",
  },
  general: {
    brandColor: "#000000",
    backgroundColor: "#FFFFFF",
    primaryButtonTextColor: "#FFFFFF",
    primaryButtonHoverColor: "#000000",
    popover: {
      cornerRadius: 0,
      header: { backgroundColor: "#000000", textColor: "#FFFFFF" },
      footer: { backgroundColor: "#FFFFFF", textColor: "#000000" },
      content: {
        backgroundColor: "#FFFFFF",
        textColor: "#000000",
        clickableList: {
          item: {
            textColor: "#000000",
            backgroundColor: "#FFFFFF",
            // Hover uses light gray, not black, so the (unchangeable) black item text stays readable.
            hover: { textColor: "#000000", backgroundColor: "#F2F4F4" },
          },
        },
      },
      input: {
        backgroundColor: "#FFFFFF",
        textColor: "#000000",
        borderColor: "#000000",
        cornerRadius: 0,
        dropdownList: {
          backgroundColor: "#FFFFFF",
          textColor: "#000000",
          borderColor: "#000000",
          cornerRadius: 0,
          shadow: "none",
          item: {
            backgroundColor: { default: "#FFFFFF", hover: "#F2F4F4", focus: "#F2F4F4" },
            textColor: "#000000",
          },
        },
        datepicker: {
          backgroundColor: "#FFFFFF",
          textColor: "#000000",
          cornerRadius: 0,
          shadow: "none",
          item: {
            backgroundColor: { default: "#FFFFFF", hover: "#F2F4F4", focus: "#F2F4F4" },
            textColor: { default: "#000000", hover: "#000000", focus: "#000000" },
          },
        },
      },
    },
    buttons: {
      primary: { backgroundColor: "#000000", textColor: "#FFFFFF" },
      cancel: { backgroundColor: "#FFFFFF", textColor: "#000000" },
    },
  },
  widget: {
    border: true,
    borderColor: "#000000",
    header: {
      titleTextColor: "#000000",
      dividerLine: true,
      dividerLineColor: "#000000",
      backgroundColor: "#FFFFFF",
    },
  },
  dashboard: {
    backgroundColor: "#FFFFFF",
    dividerLineColor: "#000000",
    dividerLineWidth: 1,
    borderColor: "#000000",
    borderWidth: 1,
    toolbar: {
      primaryTextColor: "#000000",
      secondaryTextColor: "#000000",
      backgroundColor: "#FFFFFF",
      dividerLineColor: "#000000",
      dividerLineWidth: 1,
    },
  },
  filter: {
    panel: {
      titleColor: "#000000",
      backgroundColor: "#FFFFFF",
      dividerLineColor: "#000000",
      dividerLineWidth: 1,
    },
  },
}
