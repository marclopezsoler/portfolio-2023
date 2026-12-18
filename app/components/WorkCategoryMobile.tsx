import WorkCategory from "./WorkCategory";
import { WorkCategoryMobileProps } from "@/app/types";

function WorkCategoryMobile({ works }: WorkCategoryMobileProps) {
  return <WorkCategory works={works} />;
}

export default WorkCategoryMobile;
