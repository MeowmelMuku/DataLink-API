package com.iwe3.hzl.service;

import com.iwe3.hzl.api.CategoryVo;
import com.iwe3.hzl.api.FoodRes;
import com.iwe3.hzl.dao.CategoryDao;
import com.iwe3.hzl.pojo.*;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service //标记当前类是业务层类
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryDao categoryDao; //注入CategoryDao

    @Override
    public Result getSpecialMenu() {
        Result res = new Result();
        try {
            List<Special> specials = categoryDao.findSpecial(); // 调用DAO方法

            res.setData(specials);
            res.setCode(200);
            res.setMessage("成功获取特色菜单");

        } catch (Exception e) {
            res.setCode(500);
            res.setMessage("获取特色菜单失败: " + e.getMessage());
        }
        return res;
    }

    @Override
    public Result getDessertMenu() {
        Result res = new Result();
        try {

            List<Dessert> desserts = categoryDao.findDessert(); // 调用DAO方法
            res.setData(desserts);
            res.setCode(200);
            res.setMessage("成功获取甜品菜单");
        } catch (Exception e) {
            res.setCode(500);
            res.setMessage("获取甜品菜单失败: " + e.getMessage());
        }
        return res;
    }

    @Override
    public Result getDrinkMenu() {
        Result res = new Result();
        try {
            List<Drink> drinks = categoryDao.findDrinks(); // 调用DAO方法
            res.setData(drinks);
            res.setCode(200);
            res.setMessage("成功获取饮品菜单");
        } catch (Exception e) {
            res.setCode(500);
            res.setMessage("获取饮品菜单失败: " + e.getMessage());
        }
        return res;
    }

    //重写查询所有分类和菜的方法
    @Override
    public Result getAllCategory(String keyWord) {
        //构建一个Result对象
        Result res = new Result();
        List<Food> foods;
        if (Objects.equals(keyWord, "") || keyWord.equals("undefined")) {
            //查询所有的菜
            foods = categoryDao.getAllFood();
        } else {
            foods = categoryDao.getAllFoodByKeyWord(keyWord);
        }

        /*接下来我们处理一下foods集合，取出所有的分类信息*/
        List<String> kindNames = foods.stream()
                .map(Food::getFkind)
                .collect(Collectors.toList());
        /*查询所有的分类信息*/
        List<Category> categories = categoryDao.getAllCategory();
        /*创建一个CategoryVO集合对象*/
        List<CategoryVo> categoryVos = new ArrayList<>();
        /*遍历categories,取出所有分类信息，然后进行对比*/
        for (Category category : categories) {
            /*判断kindNames中是否包含我们的分类信息*/
            if (kindNames.contains(category.getKindName())) {
                /*说明包含*/
                CategoryVo categoryVo = new CategoryVo();
                categoryVo.setCid(category.getCid());
                categoryVo.setKindName(category.getKindName());
                List<FoodRes> foodResList = new ArrayList<>();
                /*遍历foods集合*/
                for (Food food : foods) {
                    if (food.getFkind().equals(category.getKindName())) {
                        FoodRes foodRes = new FoodRes();
                        BeanUtils.copyProperties(food, foodRes);
                        foodResList.add(foodRes);
                    }
                }
                categoryVo.setFoodResList(foodResList);
                categoryVos.add(categoryVo);
            }
        }
        //设置数据到data
        res.setData(categoryVos);
        //返回res
        return res;
    }
}