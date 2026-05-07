import websiteLogo from '../assets/website-logo.jpg'

const BrandMark = ({ compact = false, className = '' }) => {
  return (
    <div className={`${compact ? '' : 'pb-4'} ${className}`}>
      <img
        alt="Ministry of Corporate Affairs"
        className={compact ? 'h-20 w-full object-contain' : 'h-24 w-full object-contain'}
        src={websiteLogo}
      />
    </div>
  )
}

export default BrandMark
