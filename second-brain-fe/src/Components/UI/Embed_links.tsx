export const Embeded_links = ({ url }: { url: string }) => {

    function getYoutubeEmbedUrl(url: string) {
  let videoId = "";

  if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("v=")) {
    videoId = url.split("v=")[1].split("&")[0];
  }

  return `https://www.youtube.com/embed/${videoId}`;
}

  // YouTube
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    return (
      <iframe
        className="w-full p-5"
        height="315"
        src={getYoutubeEmbedUrl(url)}
      ></iframe>
    );
  }

  // Twitter/X
  if (url.includes("twitter.com") || url.includes("x.com")) {

    function getTwitterid(url:string){

    
        let twitUrl= url.split("status/")[1].split("?")[0];

        return `https://twitter.com/username/status/${twitUrl}`

    }

    return (
      <blockquote className="twitter-tweet">
        <a href={getTwitterid(url)}></a>
      </blockquote>
    );
  }

  return <div>Unsupported embed type</div>;
};