import RegionalBathPage, { regionalBathMetadata } from "../components/RegionalBathPage";
import { tamilNadu } from "../data/regionalBathPages";

export const metadata = regionalBathMetadata(tamilNadu);

export default function Page() {
  return <RegionalBathPage page={tamilNadu} />;
}
