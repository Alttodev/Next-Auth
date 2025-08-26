import React from "react";

function footer() {
  return (
    <section className="mt-10">
      <div className="nav-background-color flex items-center justify-center">
        <div className="m-auto w-[85vw] max-w-[1440px]">
          <div className="flex flex-col md:flex-row justify-between items-center py-4">
            <div className="text-white text-center md:text-left">
              <p className="text-sm">© 2025 Pizza. All rights reserved.</p>
            </div>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-white">Privacy Policy</a>
              <a href="#" className="text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default footer;
