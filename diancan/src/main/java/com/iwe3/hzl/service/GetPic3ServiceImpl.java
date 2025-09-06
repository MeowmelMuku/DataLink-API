package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.GetPic2Dao;
import com.iwe3.hzl.dao.GetPic3Dao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GetPic3ServiceImpl implements GetPic3Service{
    @Autowired
    private GetPic3Dao getPic3Dao;
    @Override
    public String getPic3(int pid) {  // 添加pid参数
        return getPic3Dao.getPic3(pid);  // 传入pid
    }
}