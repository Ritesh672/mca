const tones = {
  blue: 'from-mca-blue to-[#7bb7ef]',
  green: 'from-[#1f7a4d] to-[#a4d8b5]',
  amber: 'from-[#f57c00] to-[#ffd54f]',
}

const StatAvatar = ({ tone = 'blue' }) => {
  return (
    <div
      className={`size-10 rounded-full border-2 border-white bg-linear-to-br shadow-[0_8px_16px_rgba(25,28,32,0.08)] ${tones[tone]}`}
      aria-hidden="true"
    />
  )
}

export default StatAvatar
