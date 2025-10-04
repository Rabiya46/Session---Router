import { useParams } from "react-router-dom";
import useFetch from "../../hook/useFetch";

const API = `https://jsonplaceholder.typicode.com/posts`;

const InnerData = () => {
  const { id } = useParams();
  const { data, error, loading } = useFetch(`${API}/${id}`);

  console.log(data);

  return <div>Data</div>;
};

export default InnerData;
