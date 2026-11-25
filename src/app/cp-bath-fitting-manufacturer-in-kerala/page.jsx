import RegionalBathPage, { regionalBathMetadata } from "../components/RegionalBathPage";
import { kerala } from "../data/regionalBathPages";

export const metadata = regionalBathMetadata(kerala);

export default function Page() {
  return <RegionalBathPage page={kerala} />;
}
