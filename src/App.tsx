import SocialLinks from "./components/SocialLinks";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900">
      <div className="flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
