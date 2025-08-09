function Footer() {
  return (
    <div className="bg-blue py-7 border border-t border-gray-400">
      <p className="text-2xl text-white font-bold">
        Created By R Hrithik
        <div className="flex flex-row gap-10 align-center justify-center mt-5">
          <a href="https://www.linkedin.com/in/hrithik-ramnath/">
            <p className="text-xl text-white">LinkedIn</p>
          </a>
          <a href="https://github.com/rhrithik">
            <p className="text-xl text-white">GitHub</p>
          </a>
        </div>
      </p>
    </div>
  );
}
export default Footer;
