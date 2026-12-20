import React from "react";
import { Link } from "react-router-dom";

function SupportLinks() {
  return (
    <div className="mt-10 border-t border-slate-100 pt-6 text-center">
      <p className="text-xs text-slate-400">
        نیاز به راهنمایی دارید؟
        <Link to="/Support" className="mr-1 font-semibold text-blue-600">
          تماس با پشتیبانی
        </Link>
      </p>
    </div>
  );
}

export default SupportLinks;
