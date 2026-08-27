import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FiArrowLeft,
    FiLinkedin,
    FiTwitter,
    FiInstagram,
    FiGlobe,
    FiMic,
    FiPlay,
    FiHeadphones,
    FiZap,
    FiCalendar,
    FiClock,
    FiEye,
} from "react-icons/fi";
import api from "@utils/api";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";
import Avatar from "@components/ui/Avatar";
import Spinner from "@components/ui/Spinner";
import { formatDate } from "@utils/helpers";
import {
    getCatColor,
    getCatLabel,
    resolveDate,
    resolveImageUrl,
} from "@components/home/FeaturedEpisodes";

// ── Mini Cards ────────────────────────────────────────────────

const EpisodeMiniCard = ({ episode }) => {
    const catColor = getCatColor(episode.category);
    const catLabel = getCatLabel(episode.category);
    const thumbnail = resolveImageUrl(episode.thumbnail);
    const date = resolveDate(episode);

    return (
        <Link to={`/episodes/${episode._id || ""}`}>
            <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full"
            >
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <img
                        src={thumbnail}
                        alt={episode.title || ""}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => { e.target.src = `https://picsum.photos/seed/${episode._id}/800/450`; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                            <FiPlay size={18} className="text-dark ml-0.5" />
                        </div>
                    </div>
                    <div className="absolute top-3 left-3">
                        <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{
                                backgroundColor: `${catColor}25`,
                                color: catColor,
                                border: `1px solid ${catColor}50`,
                            }}
                        >
                            {catLabel}
                        </span>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-dark/80 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
                        <FiClock size={10} className="text-primary" />
                        <span className="text-white text-xs">{episode.duration || ""}</span>
                    </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                    <h4 className="text-white font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                        {episode.title || ""}
                    </h4>
                    <p className="text-muted text-xs leading-relaxed line-clamp-2 flex-1 mb-3">
                        {episode.description || ""}
                    </p>
                    <div className="flex items-center gap-1.5 text-muted text-xs pt-3 border-t border-border/60">
                        <FiCalendar size={10} />
                        <span>{date ? formatDate(date) : ""}</span>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

const VideoMiniCard = ({ video }) => {
    const catColor = getCatColor(video.category);
    const catLabel = getCatLabel(video.category);
    const date = resolveDate(video);
    const youtubeId = video.youtubeId || "";
    const thumbnail = youtubeId
        ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
        : resolveImageUrl(video.thumbnail);

    const views = typeof video.views === "string" ? video.views
        : typeof video.views === "number" ? `${video.views}` : "0";

    return (
        <Link to={`/watch/${video._id || ""}?type=video`}>
            <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full"
            >
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <img
                        src={thumbnail}
                        alt={video.title || ""}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => { e.target.src = `https://picsum.photos/seed/${video._id}/800/450`; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                            <FiPlay size={18} className="text-dark ml-0.5" />
                        </div>
                    </div>
                    <div className="absolute top-3 left-3">
                        <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{
                                backgroundColor: `${catColor}25`,
                                color: catColor,
                                border: `1px solid ${catColor}50`,
                            }}
                        >
                            {catLabel}
                        </span>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-red-600/90 rounded-full px-2 py-0.5 flex items-center gap-1">
                        <FiPlay size={9} className="text-white" />
                        <span className="text-white text-xs">YouTube</span>
                    </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                    <h4 className="text-white font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                        {video.title || ""}
                    </h4>
                    <div className="flex items-center justify-between text-muted text-xs pt-3 border-t border-border/60 mt-auto">
                        <div className="flex items-center gap-1">
                            <FiEye size={10} />
                            <span>{views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <FiCalendar size={10} />
                            <span>{date ? formatDate(date) : ""}</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

const ShortMiniCard = ({ short }) => {
    const catColor = getCatColor(short.category);
    const catLabel = getCatLabel(short.category);
    const thumbnail = short.thumbnail?.url || (typeof short.thumbnail === "string" ? short.thumbnail : "")
        || (short.embedId ? `https://img.youtube.com/vi/${short.embedId}/hqdefault.jpg` : "")
        || `https://picsum.photos/seed/${short._id}/400/700`;

    const platformColors = {
        youtube: "#FF0000",
        instagram: "#E1306C",
        facebook: "#1877F2",
        twitter: "#1DA1F2",
    };

    const platformColor = platformColors[short.platform] || "#F5C518";

    const handleClick = () => {
        if (short.url) window.open(short.url, "_blank", "noopener,noreferrer");
    };

    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            onClick={handleClick}
            className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 cursor-pointer"
            style={{ aspectRatio: "9/16" }}
        >
            <div className="relative w-full h-full">
                <img
                    src={thumbnail}
                    alt={short.title || ""}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.src = `https://picsum.photos/seed/${short._id}/400/700`; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

                {/* Platform badge */}
                <div className="absolute top-2.5 left-2.5">
                    <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full capitalize"
                        style={{ backgroundColor: `${platformColor}30`, color: platformColor, border: `1px solid ${platformColor}50` }}
                    >
                        {short.platform || ""}
                    </span>
                </div>

                {/* Play */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-11 h-11 rounded-full flex items-center justify-center shadow-xl"
                        style={{ backgroundColor: platformColor }}
                    >
                        <FiPlay size={18} className="text-white ml-0.5" />
                    </div>
                </div>

                {/* Category */}
                <div className="absolute bottom-9 left-2 right-2">
                    <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full inline-block"
                        style={{ backgroundColor: `${catColor}30`, color: catColor }}
                    >
                        {catLabel}
                    </span>
                </div>

                {/* Title */}
                <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-xs font-semibold line-clamp-2 leading-tight">
                        {short.title || ""}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

// ── Section Component ─────────────────────────────────────────

const ContentSection = ({ title, icon, count, children, emptyMsg }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
    >
        <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                {icon}
            </div>
            <div>
                <h2 className="text-xl font-heading font-black text-white">
                    {title}
                </h2>
                <p className="text-muted text-xs">{count} {count === 1 ? "item" : "items"}</p>
            </div>
        </div>
        {count === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-10 text-center">
                <p className="text-muted text-sm">{emptyMsg}</p>
            </div>
        ) : (
            children
        )}
    </motion.div>
);

// ── Main Page ─────────────────────────────────────────────────

const GuestDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchGuestContent = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/guests/${id}/content`);
                setData(res.data.data);
            } catch (err) {
                setError(err.response?.data?.message || "Guest not found");
                setTimeout(() => navigate("/guests"), 2000);
            } finally {
                setLoading(false);
            }
        };
        fetchGuestContent();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-white text-xl font-bold mb-2">{error}</p>
                    <p className="text-muted text-sm">Redirecting to guests...</p>
                </div>
            </div>
        );
    }

    const { guest, content } = data;
    const catColor = getCatColor(guest.category);
    const catLabel = getCatLabel(guest.category);
    const photo = guest.photo?.url || (typeof guest.photo === "string" ? guest.photo : "") || "";

    return (
        <>
            <SEOHead
                title={`${guest.name || ""} - Guest`}
                description={guest.bio || ""}
                image={photo}
            />

            {/* ── Hero ─────────────────────────────────────────── */}
            <div className="relative bg-darker/60 border-b border-border overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
                </div>

                <Container className="py-14 relative z-10">
                    {/* Back */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8"
                    >
                        <Link
                            to="/guests"
                            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
                        >
                            <FiArrowLeft size={16} />
                            Back to Guests
                        </Link>
                    </motion.div>

                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                        {/* Photo */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="flex-shrink-0"
                        >
                            <div className="relative">
                                <Avatar
                                    src={photo}
                                    alt={guest.name || ""}
                                    className="border-primary"
                                    style={{ width: "140px", height: "140px" }}
                                />
                                <div
                                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center border-2 border-dark shadow-lg"
                                    style={{ backgroundColor: catColor }}
                                >
                                    <FiMic size={14} className="text-dark" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="flex-1"
                        >
                            {/* Category */}
                            <span
                                className="text-xs font-bold px-3 py-1 rounded-full inline-block mb-3"
                                style={{
                                    backgroundColor: `${catColor}20`,
                                    color: catColor,
                                    border: `1px solid ${catColor}40`,
                                }}
                            >
                                {catLabel}
                            </span>

                            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-2">
                                {String(guest.name || "")}
                            </h1>
                            <p className="text-primary font-semibold text-lg mb-1">
                                {String(guest.designation || "")}
                            </p>
                            <p className="text-muted text-base mb-4">
                                {String(guest.organization || "")}
                            </p>

                            {guest.bio && (
                                <p className="text-gray-300 leading-relaxed max-w-2xl mb-5">
                                    {String(guest.bio)}
                                </p>
                            )}

                            {/* Stats */}
                            <div className="flex items-center gap-6 mb-5">
                                <div className="text-center">
                                    <p className="text-primary font-black text-2xl">{content.episodes.length}</p>
                                    <p className="text-muted text-xs">Episodes</p>
                                </div>
                                <div className="w-px h-8 bg-border" />
                                <div className="text-center">
                                    <p className="text-primary font-black text-2xl">{content.videos.length}</p>
                                    <p className="text-muted text-xs">Videos</p>
                                </div>
                                <div className="w-px h-8 bg-border" />
                                <div className="text-center">
                                    <p className="text-primary font-black text-2xl">{content.shorts.length}</p>
                                    <p className="text-muted text-xs">Shorts</p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex items-center gap-3">
                                {guest.linkedin && (
                                    <a
                                        href={String(guest.linkedin)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                                    >
                                        <FiLinkedin size={18} />
                                    </a>
                                )}
                                {guest.twitter && (
                                    <a
                                        href={String(guest.twitter)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                                    >
                                        <FiTwitter size={18} />
                                    </a>
                                )}
                                {guest.instagram && (
                                    <a
                                        href={String(guest.instagram)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                                    >
                                        <FiInstagram size={18} />
                                    </a>
                                )}
                                {guest.website && (
                                    <a
                                        href={String(guest.website)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
                                    >
                                        <FiGlobe size={18} />
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </div>

            {/* ── Content Sections ──────────────────────────────── */}
            <Container className="py-14">

                {/* Episodes */}
                <ContentSection
                    title="Episodes"
                    icon={<FiHeadphones size={18} />}
                    count={content.episodes.length}
                    emptyMsg="No episodes found for this guest yet."
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {content.episodes.map((ep, i) => (
                            <motion.div
                                key={ep._id || i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                            >
                                <EpisodeMiniCard episode={ep} />
                            </motion.div>
                        ))}
                    </div>
                </ContentSection>

                {/* Videos */}
                <ContentSection
                    title="Videos"
                    icon={<FiPlay size={18} />}
                    count={content.videos.length}
                    emptyMsg="No videos found for this guest yet."
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {content.videos.map((video, i) => (
                            <motion.div
                                key={video._id || i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                            >
                                <VideoMiniCard video={video} />
                            </motion.div>
                        ))}
                    </div>
                </ContentSection>

                {/* Shorts */}
                <ContentSection
                    title="Shorts & Reels"
                    icon={<FiZap size={18} />}
                    count={content.shorts.length}
                    emptyMsg="No shorts found for this guest yet."
                >
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {content.shorts.map((short, i) => (
                            <motion.div
                                key={short._id || i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                            >
                                <ShortMiniCard short={short} />
                            </motion.div>
                        ))}
                    </div>
                </ContentSection>

                {/* Empty state if no content at all */}
                {content.total === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-6xl mb-4">🎙️</p>
                        <h3 className="text-white font-heading font-bold text-2xl mb-2">
                            Content Coming Soon
                        </h3>
                        <p className="text-muted text-base max-w-md mx-auto mb-8">
                            We're working on bringing you all content featuring{" "}
                            <span className="text-primary">{String(guest.name || "")}</span>.
                            Check back soon!
                        </p>
                        <Link to="/guests" className="btn-primary">
                            Browse All Guests
                        </Link>
                    </motion.div>
                )}
            </Container>
        </>
    );
};

export default GuestDetailPage;