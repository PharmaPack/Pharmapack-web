import { SearchX } from "lucide-react";
import PrimaryButton from "./components/PrimaryButton";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 sm:pt-32">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <SearchX className="w-8 h-8 sm:w-10 sm:h-10 text-brand-red" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-light text-brand-black mb-4">
          Page Not Found
        </h1>
        <p className="text-brand-gray mb-8 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <PrimaryButton href="/">Back to Home</PrimaryButton>
      </div>
    </div>
  );
}
