import { useEffect } from 'react';

// sets the browser tab title for a page
function useTitle(title) {
  useEffect(() => {
    document.title = `${title} | Student Management`;
  }, [title]);
}

export default useTitle;
