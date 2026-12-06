
from flask import Blueprint, request, jsonify
from models.medicine_model import MedicineModel

medicine_bp = Blueprint("medicines", __name__)


@medicine_bp.route("/api/medicines", methods=["GET"])
def get_medicines():
    medicines = MedicineModel.get_all()
    return jsonify(medicines)


@medicine_bp.route("/api/medicines", methods=["POST"])
def add_medicine():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    category = data.get("category")
    quantity = data.get("quantity", 0)
    price = data.get("price", 0)
    expiry_date = data.get("expiry_date")
    branch = data.get("branch")

    if not name:
        return jsonify({"error": "Dori nomini kiriting!"}), 400

    try:
        quantity = int(quantity)
        price = float(price)

        if quantity < 0 or price < 0:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({"error": "Miqdor yoki narx noto‘g‘ri!"}), 400

    MedicineModel.add(
        name, category, quantity, price, expiry_date, branch
    )

    return jsonify({
        "message": "Dori muvaffaqiyatli qo‘shildi!"
    }), 201


@medicine_bp.route("/api/medicines/<int:medicine_id>", methods=["PUT"])
def update_medicine(medicine_id):
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    category = data.get("category")
    quantity = data.get("quantity")
    price = data.get("price")
    expiry_date = data.get("expiry_date")
    branch = data.get("branch")

    if not name or quantity is None or price is None:
        return jsonify({"error": "Kerakli ma’lumotlarni kiriting!"}), 400

    try:
        quantity = int(quantity)
        price = float(price)

        if quantity < 0 or price < 0:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({"error": "Miqdor yoki narx noto‘g‘ri!"}), 400

    updated = MedicineModel.update(
        medicine_id, name, category, quantity,
        price, expiry_date, branch
    )

    if not updated:
        return jsonify({"error": "Dori topilmadi!"}), 404

    return jsonify({
        "message": "Dori muvaffaqiyatli yangilandi!"
    })


@medicine_bp.route("/api/medicines/<int:medicine_id>", methods=["DELETE"])
def delete_medicine(medicine_id):
    deleted = MedicineModel.delete(medicine_id)

    if not deleted:
        return jsonify({"error": "Dori topilmadi!"}), 404

    return jsonify({
        "message": "Dori muvaffaqiyatli o‘chirildi!"
    })
