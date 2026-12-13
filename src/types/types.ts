// types.ts
export interface Post {
    id: number;
    title: string;
    body: string;
  }
  
  // api.ts
  export const fetchPosts = async (): Promise<Post[]> => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    
    // Note: Standard fetch won't throw on 4xx/5xx status codes. Manual check required:
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    return response.json();
  };
  