// // PostsList.tsx
// import { useQuery } from '@tanstack/react-query';
// import { fetchPosts } from './api';

// export function PostsList() {
//     // TypeScript automatically knows `data` is of type `Post[] | undefined`
//     // and `error` is typed as `Error | null`
//     const { data, isLoading, isError, error } = useQuery({
//         queryKey: ['posts'], // The unique identifier used for caching
//         queryFn: fetchPosts,  // The async function from Step 3
//     });

//     if (isLoading) {
//         return <div>Loading posts...</div>;
//     }

//     // Runtime error boundary narrowing for TypeScript
//     if (isError) {
//         return <div>Error: {error instanceof Error ? error.message : 'Unknown error'}</div>;
//     }

//     return (
//         <ul>
//             {data?.map((post) => (
//                 <li key={post.id}>
//                     <h3>{post.title}</h3>
//                     <p>{post.body}</p>
//                 </li>
//             ))}
//         </ul>
//     );
// }
