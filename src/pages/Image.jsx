import penGuinPublic from "/images/penguin.webp";
import penGuinAsset from "../assets/images/penguin.webp";

export const Image = () => {
  return (
    <>
      {/* Public */}
      <img src="/images/theme.jpg" alt="1" height={350} width={350} />
      <img src={penGuinPublic} alt="2" height={350} width={350} />

      {/* Assets */}
      <img src={penGuinAsset} alt="4" height={350} width={350} />

      <img
        src="https://picsum.photos/id/237/200/300"
        alt="5"
        height={350}
        width={350}
      />
    </>
  );
};
