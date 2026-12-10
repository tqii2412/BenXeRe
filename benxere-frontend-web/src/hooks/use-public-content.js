import { useEffect, useState } from "react";
import { publicContentFallback } from "../constants/public-content";
import { getPublicContent } from "../services/public-content-service";

const usePublicContent = () => {
  const [content, setContent] = useState(publicContentFallback);

  useEffect(() => {
    let isMounted = true;

    const loadContent = async () => {
      try {
        const result = await getPublicContent();
        if (isMounted && result) {
          setContent(result);
        }
      } catch (error) {
        console.error("Failed to load public content, using fallback:", error);
      }
    };

    loadContent();

    return () => {
      isMounted = false;
    };
  }, []);

  return content;
};

export default usePublicContent;
