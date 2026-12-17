import { useSiteTheme, SITE_COLORS, SITE_FONTS } from "../../context/SiteThemeContext.jsx";
import CreatorColumn from "./SitePreviewCreator.jsx";
import FeedColumn from "./SitePreviewFeed.jsx";
import SitePreviewHeader from "./SitePreviewHeader.jsx";
import SitePreviewSidebar from "./SitePreviewSidebar.jsx";
import "./sitePreview.css";

const creatorSite = {
  creator: {
    name: "Maya Chen",
    bio: "Yoga teacher & wellness coach · slow living advocate. Sharing what's helping me build a life that feels good, one mindful step at a time",
    highlights: ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tip..."],
  },
  posts: [
    {
      time: "Pinned · 1h ago",
      kind: "four",
      caption: "Sunday market haul + what's in my studio bag this week",
    },
    {
      time: "2h ago",
      text: "Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies, rest is a practice not a reward, and the…",
    },
    {
      time: "5h ago",
      kind: "three",
      caption: "Studio shoot",
    },
  ],
};

export default function SitePreview() {
  const { color, font } = useSiteTheme();
  const selectedColor = SITE_COLORS.find((option) => option.id === color);
  const selectedFont = SITE_FONTS.find((option) => option.id === font);
  const themeStyle = {
    "--site-accent": `var(${selectedColor.variable})`,
    "--site-font": `var(${selectedFont.variable})`,
  };

  return (
    <div className="site-preview" style={themeStyle}>
      <SitePreviewHeader />
      <div className="site-preview-columns">
        <CreatorColumn creator={creatorSite.creator} />
        <FeedColumn posts={creatorSite.posts} />
        <SitePreviewSidebar />
      </div>
    </div>
  );
}
