import { Link } from "react-router-dom";
import useFetch from "../../hook/useFetch";

const API = `https://jsonplaceholder.typicode.com/posts?_limit=10`;

interface Post {
  id: number;
  title: string;
  body: string;
}

const Posts = () => {
  const { data, error, loading } = useFetch(API);

  console.log(data);

  return (
    <div>
      {loading ? (
        <div className="text-5xl bg-yellow-400 px-4 py-2 rounded-2xl">
          Loading....
        </div>
      ) : (
        <>
          <h1>Posts</h1>

          <table className="border">
            <thead className="border bg-green-600 text-white">
              <tr className="flex justify-between items-start w-full p-4">
                <th>#</th>
                <th>Title</th>
                <th>Body</th>
                <th>More</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item: Post) => (
                <tr
                  className="border flex justify-center items-start w-full p-4"
                  key={item.id}
                >
                  <td>{item.id}</td>
                  <td>{item.title}</td>
                  <td>{item.body}</td>
                  <td className="text-blue-500">
                    <Link to={item.id.toString()}>Full info</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default Posts;
