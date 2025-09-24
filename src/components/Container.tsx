import { cn } from "../utils/cn";

interface Props {
    children: React.ReactNode;
    className?: string;
}
const Container = ({children, className} : Props) => {
  return (
      <div className={cn('mx-auto w-full px-[24px] py-[32px]', className)}>
          {children}
    </div>
  )
}

export default Container