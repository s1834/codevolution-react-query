import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchUserByEmail = (email) => {
  return axios.get(`http://localhost:4000/users/${email}`);
};

const fetchChannelById = (channelId) => {
  return axios.get(`http://localhost:4000/channels/${channelId}`);
};

export const DependentQueriesPage = ({ email }) => {
  const { data: user } = useQuery({
    queryKey: ["user", email],
    queryFn: () => fetchUserByEmail(email),
  });

  const channelId = user?.data?.channelId;
  useQuery({
    queryKey: ["courses", channelId],
    queryFn: () => fetchChannelById(channelId),
    enabled: !!channelId,
  });

  return <div>Dependent Queries Page</div>;
};
