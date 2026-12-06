
from flask import Blueprint, request, jsonify
from models.branch_model import BranchModel

branch_bp = Blueprint("branches", __name__)


@branch_bp.route("/api/branches", methods=["GET"])
def get_branches():
    branches = BranchModel.get_all()
    return jsonify(branches)


@branch_bp.route("/api/branches", methods=["POST"])
def add_branch():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    address = data.get("address", "")
    phone = data.get("phone", "")

    if not name:
        return jsonify({
            "error": "Filial nomini kiriting!"
        }), 400

    BranchModel.add(name, address, phone)

    return jsonify({
        "message": "Filial muvaffaqiyatli qo‘shildi!"
    }), 201


@branch_bp.route("/api/branches/<int:branch_id>", methods=["PUT"])
def update_branch(branch_id):
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    address = data.get("address", "")
    phone = data.get("phone", "")

    if not name:
        return jsonify({
            "error": "Filial nomini kiriting!"
        }), 400

    updated = BranchModel.update(
        branch_id, name, address, phone
    )

    if not updated:
        return jsonify({
            "error": "Filial topilmadi!"
        }), 404

    return jsonify({
        "message": "Filial muvaffaqiyatli yangilandi!"
    })


@branch_bp.route("/api/branches/<int:branch_id>", methods=["DELETE"])
def delete_branch(branch_id):
    deleted = BranchModel.delete(branch_id)

    if not deleted:
        return jsonify({
            "error": "Filial topilmadi!"
        }), 404

    return jsonify({
        "message": "Filial muvaffaqiyatli o‘chirildi!"
    })
