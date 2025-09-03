package com.example.demo.Servecies;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Model.UserModel;
import com.example.demo.Repo.UserRepo;

@Service
public class UserServiciesImpl implements UserServecies {

    @Autowired
    private UserRepo userRepo;

    @Override
    public boolean addUser(UserModel X) {

        try {
            userRepo.save(X);
            return true;
        } catch (Exception e) {
            return false;
        }

    }

    @Override
    public boolean checkLogin(String email, String password) {
        try {
            UserModel user = userRepo.findByEmail(email);
            if (user != null && user.getPassword().equals(password)) {
                return true;
            } else {
                return false;
            }
        } catch (Exception e) {
            return false;
        }
    }

}
