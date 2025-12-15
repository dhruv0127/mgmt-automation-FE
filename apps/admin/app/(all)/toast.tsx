import { useTheme } from "next-themes";
import { Toast } from "@mgmt-automation/propel/toast";
import { resolveGeneralTheme } from "@mgmt-automation/utils";

export function ToastWithTheme() {
  const { resolvedTheme } = useTheme();
  return <Toast theme={resolveGeneralTheme(resolvedTheme)} />;
}
