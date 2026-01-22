# React + MUI + TanStack Query Ultimate Template

This is a comprehensive, production-ready dashboard demonstrating the integration of **Material UI (MUI) v6** and **TanStack Query (v5)**. It features over 30+ MUI components used in a real-world context.

---

## 🛠️ Components Showcase (Sare Components)

This project implements almost all major MUI component categories:

### 1. Navigation & Layout
- **AppBar & Toolbar**: Responsive header with icons.
- **Drawer**: Side navigation menu.
- **Tabs & Tab**: Content switching with icon support.
- **Breadcrumbs**: Page path navigation.
- **Grid & Stack**: Modern flexbox and CSS grid layouts.
- **Container**: Responsive page constraints.

### 2. Data Display
- **Card & CardContent**: Container for grouped information.
- **List & ListItem**: For displaying user directories.
- **Avatar & AvatarGroup**: User profile visuals.
- **Chip**: Status indicators (e.g., "Verified", "Active").
- **Accordion**: Collapsible FAQ section.
- **Typography**: Complete font hierarchy system.
- **Divider**: Visual separators.
- **Rating**: User feedback visualization.

### 3. Forms & Inputs (FormsShowcase.tsx)
- **TextField**: Outlined and Filled inputs.
- **Select**: Dropdown menus.
- **Autocomplete**: Searchable selection.
- **Switch & Checkbox**: Binary toggles.
- **RadioGroup**: Multiple choice selection.
- **Slider**: Range selection.
- **Button & IconButton**: Action triggers.

### 4. Feedback & Lab
- **Dialog**: Detailed views via popups.
- **Snackbar & Alert**: Toast notifications for user actions.
- **Stepper**: Visualizing multi-step processes.
- **Pagination**: Splitting data into pages.
- **CircularProgress**: Loading state indicators.
- **Tooltip**: Helper text on hover.
- **Badge**: Notification counters on icons.
- **SpeedDial**: Floating action button with sub-actions.

---

## 🎨 Styling Architecture

We use four professional methods to style this dashboard:
1. **Global Theme**: Defined in `src/theme.ts` for app-wide branding.
2. **`sx` Prop**: For rapid layout adjustments.
3. **`styled` API**: For reusable custom components (e.g., `StyledPaper`).
4. **Theme Customization**: Overriding default component behaviors (e.g., Button hover effects).

---

## 💎 TanStack Query Implementation
- **Data Synchronizer**: Handling background updates for the `UserList`.
- **Global Cache**: Ensuring no redundant API calls.
- **Refetch Logic**: Manual refresh via the `IconButton`.

## 📂 Project Structure
- `src/theme.ts`: Design system configuration.
- `src/queryClient.ts`: TanStack Query setup.
- `src/components/UserList.tsx`: Complex data display with Dialog/Menu/Snackbar.
- `src/components/FormsShowcase.tsx`: Collection of all form controls.
- `src/App.tsx`: Main dashboard layout orchestration.

## 🏃 Getting Started
```bash
npm install
npm run dev -- --force
```
