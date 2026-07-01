"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import request, jsonify, Blueprint
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required
from werkzeug.security import generate_password_hash, check_password_hash
from api.models import db, User
from flask_cors import CORS

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():
    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200


@api.route('/signup', methods=['POST'])
def signup():
    body = request.get_json(silent=True) or {}
    name = (body.get('name') or '').strip()
    last_name = (body.get('last_name') or '').strip()
    location = (body.get('location') or '').strip()
    phone = (body.get('phone') or '').strip()
    email = (body.get('email') or '').strip().lower()
    password = (body.get('password') or '').strip()

    if not name or not last_name or not location or not phone or not email or not password:
        return jsonify({"msg": "All fields are required"}), 400

    try:
        age = int(body.get('age'))
    except (TypeError, ValueError):
        return jsonify({"msg": "Age must be a number"}), 400

    if age < 1:
        return jsonify({"msg": "Age must be greater than zero"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"msg": "The user already exists"}), 400

    user = User(
        name=name,
        last_name=last_name,
        age=age,
        location=location,
        phone=phone,
        email=email,
        password=generate_password_hash(password),
        is_active=True,
    )
    db.session.add(user)
    db.session.commit()

    return jsonify({"msg": "User created successfully"}), 201


@api.route('/login', methods=['POST'])
def login():
    body = request.get_json(silent=True) or {}
    email = (body.get('email') or '').strip().lower()
    password = (body.get('password') or '').strip()

    if not email or not password:
        return jsonify({"msg": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({"msg": "Invalid credentials"}), 401

    token = create_access_token(identity=user.email)

    return jsonify({"token": token, "user": user.serialize()}), 200


@api.route('/private', methods=['GET'])
@jwt_required()
def private():
    email = get_jwt_identity()
    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"msg": "User does not exist"}), 404

    return jsonify({"user": user.serialize()}), 200
