package com.example.demo.Servecies;

import com.example.demo.Model.UserModel;

public interface UserServecies {

    public boolean addUser(UserModel X);

    public boolean checkLogin(String email, String password);
} 
