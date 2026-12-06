
from flask import Flask, render_template

from models.database import create_tables
from controllers.medicine_controller import medicine_bp
from controllers.branch_controller import branch_bp

app = Flask(
    __name__,
    template_folder="views/templates",
    static_folder="views/static"
)

create_tables()

app.register_blueprint(medicine_bp)
app.register_blueprint(branch_bp)


@app.route("/")
def home():
    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True)
