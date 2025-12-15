import { useTheme } from "next-themes";
// mgmt-automation imports
import { Toast } from "@mgmt-automation/propel/toast";
import { resolveGeneralTheme } from "@mgmt-automation/utils";

export function ToastProvider({ children }: { children: React.ReactNode }) {
  // themes
  const { resolvedTheme } = useTheme();

  return (
    <>
      <Toast theme={resolveGeneralTheme(resolvedTheme)} />
      {children}
    </>
  );
}
