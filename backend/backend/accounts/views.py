from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

@api_view(["POST"])
def register(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if User.objects.filter(username=username).exists():
        return Response({"error":"User already exists"})

    user = User.objects.create_user(
        username=username,
        password=password
    )

    return Response({"message":"User created successfully"})



@api_view(["POST"])
def login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    try:
        user = User.objects.get(username=username)

        if user.check_password(password):

            refresh = RefreshToken.for_user(user)

            return Response({
                "refresh": str(refresh),
                "access": str(refresh.access_token),
                "username": user.username
            })

        else:
            return Response({"error":"Invalid password"})

    except:
        return Response({"error":"User not found"})