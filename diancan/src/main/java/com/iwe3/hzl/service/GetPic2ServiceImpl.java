package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.GetPic2Dao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GetPic2ServiceImpl implements GetPic2Service {
    @Autowired
    private GetPic2Dao getPic2Dao;

    @Override
    public String getPic2() {
        return getPic2Dao.getPic2();  // 从数据库获取图片地址
    }
}