type MainLayOutProps = {
  children: React.ReactNode;
};

function MainLayout({ children }: MainLayOutProps) {
  return <div>{children}</div>;
}

export default MainLayout;
