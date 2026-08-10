import BrandLogo from '../layout/BrandLogo';

export default function MobileListHeader() {
  return (
    <div className="md:hidden mb-6 px-1 flex items-center justify-center gap-2">
      <BrandLogo size={44} priority />
      <span className="text-3xl font-semibold leading-none text-gray-900">Just Get</span>
    </div>
  );
}
