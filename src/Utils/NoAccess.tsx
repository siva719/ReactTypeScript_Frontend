const NoAccess = ({ message }: { message: string }) => {
  return (
    <div style={{ padding: "20px", color: "red" }}>
      <h2>Access Denied</h2>
      <p>{message}</p>
      <p>Please contact the admin for access.</p>
    </div>
  );
};

export default NoAccess;